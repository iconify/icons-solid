import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oz3u6kv0q.css';
import '../../css/t/tmve-u0kt.css';
import '../../css/h/hed90zs6t.css';
import '../../css/s/s55jbiw6r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oz3u6kv0q"/><path class="tmve-u0kt"/><path class="hed90zs6t"/><path class="s55jbiw6r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-vertical-distribute-center"} {...others} />);
}

export default Component;
