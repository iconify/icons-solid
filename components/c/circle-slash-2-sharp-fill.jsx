import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.ue5oinx4i {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M23 2.41406L2.41406 23L1 21.5859L21.5859 1L23 2.41406ZM20.8604 7.36523C21.5867 8.75101 22 10.3269 22 12C22 17.5228 17.5228 22 12 22C10.3269 22 8.75101 21.5867 7.36523 20.8604L20.8604 7.36523ZM12 2C13.6644 2 15.2328 2.40861 16.6133 3.12793L3.12793 16.6133C2.40861 15.2328 2 13.6644 2 12C2 6.4772 6.4772 2 12 2Z");
}
</style><path clip-rule="evenodd" class="ue5oinx4i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:circle-slash-2-sharp-fill"} {...others} />);
}

export default Component;
