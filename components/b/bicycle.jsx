import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skrtrwb5f.css';
import '../../css/x/xtr8dbbti.css';
import '../../css/c/c26q14boe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="skrtrwb5f"/><circle class="xtr8dbbti"/><path class="c26q14boe"/><line x1="11.5" x2="8.25" y1="15.5" y2="6.75"/><line x1="18" x2="14.5" y1="15.5" y2="6.75"/><line x1="7" x2="9.75" y1="6.75" y2="6.75"/><line x1="13" x2="15.75" y1="6.75" y2="6.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bicycle"} {...others} />);
}

export default Component;
