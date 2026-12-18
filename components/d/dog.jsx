import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/u/udjifsbey.css';
import '../../css/k/krufxl93m.css';
import '../../css/s/s2wxhsb5m.css';
import '../../css/b/br43tubqo.css';
import '../../css/x/xcqo2cxui.css';
import '../../css/g/gnnsd04fm.css';
import '../../css/j/jouebnf1m.css';
import '../../css/u/uc921vaiw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGTKEEdG4C" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="udjifsbey"/><path class="krufxl93m"/></mask><mask id="SVGXzpdhbcz" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="krufxl93m"/></mask></defs><g mask="url(#SVGTKEEdG4C)"><path class="s2wxhsb5m"/></g><g mask="url(#SVGXzpdhbcz)"><path class="br43tubqo"/></g><path class="xcqo2cxui"/><path class="gnnsd04fm"/><path class="jouebnf1m"/><path class="uc921vaiw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dog"} {...others} />);
}

export default Component;
