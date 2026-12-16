import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/ruo5fdb7x.css';
import '../../css/y/yawtulk4w.css';
import '../../css/u/ua1vo1bbb.css';
import '../../css/c/c_badf2-m.css';
import '../../css/z/z7x7p3bjq.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ruo5fdb7x"/><path class="wm-shine yawtulk4w"/><path class="ua1vo1bbb wm-k"/><path class="c_badf2-m wm-a"/><path class="wm-s z7x7p3bjq"/><path class="jgtis7b9v wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:eye-off"} {...others} />);
}

export default Component;
