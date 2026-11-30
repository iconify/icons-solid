import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yqk-9cc3a.css';
import '../../css/f/fik-sl3gj.css';
import '../../css/l/lt6dgvb6t.css';
import '../../css/u/u4etaw-ci.css';
import '../../css/g/gy_gtip8n.css';
import '../../css/s/sntnxqbdb.css';
import '../../css/e/e54bewscq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yqk-9cc3a"/><path class="fik-sl3gj"/><path class="lt6dgvb6t"/><path class="u4etaw-ci"/><path class="gy_gtip8n"/><path class="sntnxqbdb"/><path class="e54bewscq"/><path class="fik-sl3gj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:notebook-pen-duotone"} {...others} />);
}

export default Component;
