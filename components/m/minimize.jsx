import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vz90_0bsl.css';
import '../../css/x/x3_62ac1h.css';
import '../../css/w/wjaaf0bgo.css';
import '../../css/u/u7rdlbw-l.css';
import '../../css/x/xvz4-4btt.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="vz90_0bsl"/><path transform="translate(-.664 -.664)scale(1.083)" class="x3_62ac1h"/><path transform="translate(-.664 -.664)scale(1.083)" class="wjaaf0bgo"/><path transform="translate(-.664 -.664)scale(1.083)" class="u7rdlbw-l"/><path transform="translate(-.664 -.664)scale(1.083)" class="xvz4-4btt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:minimize"} {...others} />);
}

export default Component;
