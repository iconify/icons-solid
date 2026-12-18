import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qo64-bb9k.css';
import '../../css/l/lu-_ojblf.css';
import '../../css/h/h6tp_o83e.css';
import '../../css/i/i4gtupb2j.css';
import '../../css/u/ukupx2beq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="qo64-bb9k"/><path class="lu-_ojblf"/><path class="h6tp_o83e"/><path class="i4gtupb2j"/><path class="ukupx2beq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:target"} {...others} />);
}

export default Component;
