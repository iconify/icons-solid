import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.zha7ifpla {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 4C18.4183 4 22 7.5817 22 12C22 16.4183 18.4183 20 14 20L12 20L12 4ZM1 7L9 7M1 12L9 12M1 17L9 17");
}
</style><path class="zha7ifpla"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:headlight-sharp"} {...others} />);
}

export default Component;
