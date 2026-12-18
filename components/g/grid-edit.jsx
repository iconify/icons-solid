import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c412nkdro.css';
import '../../css/f/f2pqn5bcc.css';
import '../../css/c/cmbpffb5g.css';
import '../../css/t/to2va6bho.css';
import '../../css/h/hexa9bb9o.css';
import '../../css/q/qlrij29di.css';
import '../../css/v/v4apigl1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c412nkdro"/><path class="f2pqn5bcc"/><path class="cmbpffb5g"/><path class="to2va6bho"/><path class="hexa9bb9o"/><path class="qlrij29di"/><path class="v4apigl1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:grid-edit"} {...others} />);
}

export default Component;
