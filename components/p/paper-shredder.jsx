import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yo1xmebvz.css';
import '../../css/q/qlj5fjkyv.css';
import '../../css/w/wxbdp7bgc.css';
import '../../css/y/yyxky30oe.css';
import '../../css/c/cccio0q-g.css';
import '../../css/q/q7am5hwdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yo1xmebvz"/><path class="qlj5fjkyv"/><path class="wxbdp7bgc"/><path class="yyxky30oe"/><path class="cccio0q-g"/><path class="q7am5hwdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:paper-shredder"} {...others} />);
}

export default Component;
