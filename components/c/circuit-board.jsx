import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/y/yzna30buw.css';
import '../../css/w/w8sqckb-f.css';
import '../../css/n/n4tia1jvx.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><path transform="translate(-.664 -.664)scale(1.083)" class="yzna30buw"/><path transform="translate(-.664 -.664)scale(1.083)" class="w8sqckb-f"/><path transform="translate(-.664 -.664)scale(1.083)" class="n4tia1jvx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:circuit-board"} {...others} />);
}

export default Component;
