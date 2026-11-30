import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xidteccgz.css';
import '../../css/a/a90pxtbss.css';
import '../../css/d/d8k-evazh.css';
import '../../css/u/um3-4gzua.css';
import '../../css/j/jb6xe8b8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xidteccgz"/><path class="a90pxtbss"/><path class="d8k-evazh"/><path class="um3-4gzua"/><path class="jb6xe8b8q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cookie"} {...others} />);
}

export default Component;
