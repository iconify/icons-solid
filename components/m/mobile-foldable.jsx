import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/w/w_mp8m_5m.css';
import '../../css/o/ou3-o7b-x.css';
import '../../css/j/ji552obnj.css';
import '../../css/j/j_u2gbc5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="w_mp8m_5m"/><path class="ou3-o7b-x"/><path class="ji552obnj"/><path class="j_u2gbc5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mobile-foldable"} {...others} />);
}

export default Component;
