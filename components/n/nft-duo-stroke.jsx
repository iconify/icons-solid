import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dpm8407wn.css';
import '../../css/x/xauvlvtae.css';
import '../../css/k/kf8csjb7w.css';
import '../../css/p/p18q73brv.css';
import '../../css/v/vn12v0wna.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dpm8407wn"/><path class="xauvlvtae"/><path class="kf8csjb7w"/><path class="p18q73brv"/><path clip-rule="evenodd" class="vn12v0wna"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:nft-duo-stroke"} {...others} />);
}

export default Component;
