import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2ssjr6wv.css';
import '../../css/g/giayhddwb.css';
import '../../css/m/mxuubybyt.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/i/i58tk4-wx.css';
import '../../css/f/fwyf93qcw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c2ssjr6wv"/><path class="giayhddwb"/><path class="mxuubybyt"/><path class="sxs-rfblv"/><path class="i58tk4-wx"/><path class="fwyf93qcw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:megaphone-off-duotone"} {...others} />);
}

export default Component;
