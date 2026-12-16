import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kzsgximhe.css';
import '../../css/s/sp9rp4bau.css';
import '../../css/q/qoq_pebwo.css';
import '../../css/x/xlqbgvvhv.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kzsgximhe"/><path class="sp9rp4bau"/><path class="qoq_pebwo wm-k"/><path class="wm-a xlqbgvvhv"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:christmas-tree"} {...others} />);
}

export default Component;
