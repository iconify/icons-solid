import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/z/z6mag9kwd.css';
import '../../css/u/uovdrzbeb.css';
import '../../css/x/xtc8shbfg.css';
import '../../css/w/wr34hob6l.css';
import '../../css/b/bisrs353j.css';
import '../../css/q/qj_531ivl.css';
import '../../css/m/m3yyxpb3t.css';
import '../../css/y/y-12p5nni.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="z6mag9kwd"/><path class="uovdrzbeb"/><path class="xtc8shbfg"/><path class="wr34hob6l"/><path class="bisrs353j"/><path class="qj_531ivl"/><path class="m3yyxpb3t"/><path class="y-12p5nni"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-remove-twotone"} {...others} />);
}

export default Component;
