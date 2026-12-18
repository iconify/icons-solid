import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/z/z9wmgwy7b.css';
import '../../css/e/evwky6boe.css';
import '../../css/c/c3cpvmfqs.css';
import '../../css/x/x5y-ztd0i.css';
import '../../css/e/exvpe_b3r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jgjjp7t-j"/><rect class="z9wmgwy7b"/><circle class="evwky6boe"/><circle class="c3cpvmfqs"/><circle class="x5y-ztd0i"/><circle class="exvpe_b3r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:padding"} {...others} />);
}

export default Component;
