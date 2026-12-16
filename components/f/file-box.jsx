import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hsnvnlbjz.css';
import '../../css/r/rv18d-bsv.css';
import '../../css/d/d68sub0-o.css';
import '../../css/y/yzjhb4b7r.css';
import '../../css/h/h-xq08bgz.css';
import '../../css/b/bg7y0c83w.css';
import '../../css/x/xkv1_0hyy.css';
import '../../css/u/ubj3mab9h.css';
import '../../css/g/ghlxhgbor.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="hsnvnlbjz wm-shadow"/><path class="rv18d-bsv wm-shadow"/><path class="d68sub0-o"/><path class="yzjhb4b7r"/><path class="h-xq08bgz"/><path class="bg7y0c83w"/><path class="xkv1_0hyy"/><path class="ubj3mab9h"/><path class="ghlxhgbor"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:file-box"} {...others} />);
}

export default Component;
