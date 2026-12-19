import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/fges9cbin.css';
import '../../css/g/gl87gipcv.css';
import '../../css/b/b56j_o1ws.css';
import '../../css/t/ty1985bnf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="fges9cbin"/><path class="gl87gipcv"/><path class="b56j_o1ws"/></g><path class="ty1985bnf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:plant-bulk"} {...others} />);
}

export default Component;
