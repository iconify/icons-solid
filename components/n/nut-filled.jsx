import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oqb4j_biq.css';
import '../../css/s/s9gv42h3v.css';
import '../../css/t/tgbtofu1g.css';
import '../../css/l/lzyk5cbht.css';
import '../../css/k/kg90764oa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oqb4j_biq"/><path class="s9gv42h3v"/><path class="tgbtofu1g"/><path class="lzyk5cbht"/><path class="kg90764oa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nut-filled"} {...others} />);
}

export default Component;
