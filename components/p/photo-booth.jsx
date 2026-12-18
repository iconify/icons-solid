import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ky4v2ibuk.css';
import '../../css/c/cswgn7air.css';
import '../../css/c/casohmb1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ky4v2ibuk"/><line x1="3" x2="21" y1="21" y2="21"/><line x1="4.5" x2="19.5" y1="8" y2="8"/><path class="cswgn7air"/><circle class="casohmb1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:photo-booth"} {...others} />);
}

export default Component;
