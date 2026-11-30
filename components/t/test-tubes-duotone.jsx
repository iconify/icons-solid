import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dr74ekjhw.css';
import '../../css/i/iljvx6brg.css';
import '../../css/w/wzvuqzbvm.css';
import '../../css/x/xkj791b4i.css';
import '../../css/q/qd6xkri5d.css';
import '../../css/w/wdtdou8nj.css';
import '../../css/c/cuu67xb2g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="dr74ekjhw"/><path class="iljvx6brg"/><path class="wzvuqzbvm"/><path class="xkj791b4i"/><path class="qd6xkri5d"/><path class="wdtdou8nj"/><path class="cuu67xb2g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:test-tubes-duotone"} {...others} />);
}

export default Component;
