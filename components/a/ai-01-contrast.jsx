import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/i/if7hnc4cm.css';
import '../../css/h/hwl6tmbae.css';
import '../../css/h/hsq-iabst.css';
import '../../css/k/kigab392b.css';
import '../../css/s/scf_cnxjq.css';
import '../../css/f/fy6df5f9k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="if7hnc4cm"/><path class="hwl6tmbae"/><path class="hsq-iabst"/></g><path class="kigab392b"/><path class="scf_cnxjq"/><path class="fy6df5f9k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ai-01-contrast"} {...others} />);
}

export default Component;
