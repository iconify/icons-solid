import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ntfgq2bsf.css';
import '../../css/u/uzq7kdb7b.css';
import '../../css/p/p-lkpebqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ntfgq2bsf"/><circle class="uzq7kdb7b"/><path class="p-lkpebqt"/><line x1="4" x2="20" y1="5" y2="5"/><line x1="4" x2="15" y1="9" y2="9"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:read-mode"} {...others} />);
}

export default Component;
