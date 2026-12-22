import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bcwxioy9l.css';
import '../../css/g/gfslkrbbg.css';
import '../../css/y/yh2x5ibfx.css';
import '../../css/v/v3rk91ffh.css';
import '../../css/v/ve5pzcc5c.css';
import '../../css/i/i6_sa4bqa.css';
import '../../css/i/ioig3eizm.css';
import '../../css/b/b8lv4sh6q.css';
import '../../css/p/p8oz2qo8u.css';
import '../../css/l/lcd940bla.css';
import '../../css/c/c0x3yub4f.css';
import '../../css/r/raeg0bu7t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="bcwxioy9l"/><path class="gfslkrbbg"/><path class="yh2x5ibfx"/><path class="v3rk91ffh"/><path class="ve5pzcc5c"/><path class="i6_sa4bqa"/><path class="ioig3eizm"/><path class="b8lv4sh6q"/><path class="p8oz2qo8u"/><path class="lcd940bla"/><path class="c0x3yub4f"/><path class="raeg0bu7t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:microchip"} {...others} />);
}

export default Component;
