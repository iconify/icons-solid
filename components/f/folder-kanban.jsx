import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/crie9r7xp.css';
import '../../css/y/yjkk_qt3v.css';
import '../../css/q/q7gjkubwk.css';
import '../../css/c/cvb415l6v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="crie9r7xp"/><path class="yjkk_qt3v"/><path class="q7gjkubwk"/><path class="cvb415l6v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-kanban"} {...others} />);
}

export default Component;
