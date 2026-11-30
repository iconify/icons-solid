import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d5y-5-brx.css';
import '../../css/v/vaickb0of.css';
import '../../css/p/pu2hdpywj.css';
import '../../css/w/wew0vnk_n.css';
import '../../css/i/i36n_dbln.css';
import '../../css/h/hwky8kb9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d5y-5-brx"/><path class="vaickb0of"/><path class="pu2hdpywj"/><path class="wew0vnk_n"/><path class="i36n_dbln"/><path class="hwky8kb9f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:asterisk-duotone"} {...others} />);
}

export default Component;
