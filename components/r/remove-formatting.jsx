import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/s7vkn0d0n.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/a/am5uxjbya.css';
import '../../css/s/s0xom7ovx.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGIJkXyIsB" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="s7vkn0d0n"/></mask></defs><g mask="url(#SVGIJkXyIsB)" transform="translate(-.664 -.664)scale(1.083)"><path class="vz90_0bsl"/></g><g mask="url(#SVGIJkXyIsB)" transform="translate(-.664 -.664)scale(1.083)"><path class="am5uxjbya"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="s0xom7ovx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:remove-formatting"} {...others} />);
}

export default Component;
