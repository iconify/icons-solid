import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/h/ht7bm3bto.css';
import '../../css/h/hgwp7mb5v.css';
import '../../css/b/befzdicyt.css';
import '../../css/x/xg7ffsfbx.css';
import '../../css/z/z99-odbir.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ht7bm3bto"/><path class="hgwp7mb5v wm-shine"/><path class="befzdicyt wm-k"/><path class="wm-a xg7ffsfbx"/><path class="wm-deco z99-odbir"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:fence"} {...others} />);
}

export default Component;
