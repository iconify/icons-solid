import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m26jjjafv.css';
import '../../css/e/edx5vpb5b.css';
import '../../css/f/fsbgzxbis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="m26jjjafv"/><line x1="5.6" x2="9" y1="18.4" y2="15"/><line x1="15" x2="18.4" y1="9" y2="5.6"/><circle class="edx5vpb5b"/><circle class="fsbgzxbis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:anchor-point"} {...others} />);
}

export default Component;
