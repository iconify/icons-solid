import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhlnfob5x.css';
import '../../css/k/kw_qidm_b.css';
import '../../css/o/o69h8cbfw.css';
import '../../css/z/zkckyqbcl.css';
import '../../css/c/cjap-grqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lhlnfob5x"/><path class="kw_qidm_b"/><path class="o69h8cbfw"/><path class="zkckyqbcl"/><path class="cjap-grqn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:incognito"} {...others} />);
}

export default Component;
