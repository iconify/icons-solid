import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cxraclb8m.css';
import '../../css/h/hp_rbabqq.css';
import '../../css/p/pfvslvqgt.css';
import '../../css/q/qtld8gbnf.css';
import '../../css/b/b9z2ce5dz.css';
import '../../css/t/tyhr1vbny.css';
import '../../css/p/pfdsvy2rr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cxraclb8m"/><path class="hp_rbabqq"/><path class="pfvslvqgt wm-shine"/><path class="qtld8gbnf wm-k"/><path class="b9z2ce5dz wm-a"/><path class="tyhr1vbny"/><path class="pfdsvy2rr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mithai-box"} {...others} />);
}

export default Component;
