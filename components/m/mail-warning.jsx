import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fcssdsb4a.css';
import '../../css/g/gp71xpb4y.css';
import '../../css/l/l9bo7vfpj.css';
import '../../css/x/xa8xei8qa.css';
import '../../css/x/xlplyvgfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="fcssdsb4a"/><path class="gp71xpb4y"/><path class="l9bo7vfpj"/><path class="xa8xei8qa"/><path class="xlplyvgfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:mail-warning"} {...others} />);
}

export default Component;
