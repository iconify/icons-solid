import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.klkiogb4g {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M2 5L7 5L8.2001 3.4C8.389 3.1482 8.6854 3 9.0001 3L14.9999 3C15.3146 3 15.611 3.1482 15.7999 3.4L17 5L22 5C22.5523 5 23 5.4477 23 6L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 6C1 5.4477 1.4477 5 2 5ZM11 13.5858L9.4142 12L8 13.4142L11.2929 16.7071C11.6834 17.0976 12.3166 17.0976 12.7071 16.7071L16 13.4142L14.5858 12L13 13.5858L13 9L11 9Z");
}
</style><path clip-rule="evenodd" class="klkiogb4g"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:camera-arrow-down-sharp-fill"} {...others} />);
}

export default Component;
