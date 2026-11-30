import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/u/uv9g6tbgw.css';
import '../../css/y/yy1d2s37x.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><path transform="translate(-.664 -.664)scale(1.083)" class="uv9g6tbgw"/><path transform="translate(-.664 -.664)scale(1.083)" class="yy1d2s37x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:text-size"} {...others} />);
}

export default Component;
