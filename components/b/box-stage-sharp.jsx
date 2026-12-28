import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.o32knqbdn {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 2L19.5 5.573L19.5 13.893L12 17.466L4.5 13.893L4.5 5.573ZM4.5 5.573L12 9.323L19.5 5.573M12 9.323L12 17.466M1.4301 16.9645L12 22L22.5699 16.9645");
}
</style><path class="o32knqbdn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"keyline-icons:box-stage-sharp"} {...others} />);
}

export default Component;
