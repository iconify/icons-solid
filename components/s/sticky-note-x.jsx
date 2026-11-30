import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zmuljubko.css';
import '../../css/h/hhies5bzr.css';
import '../../css/d/de9oyjbod.css';
import '../../css/o/oswzfrtbd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zmuljubko"/><path class="hhies5bzr"/><path class="de9oyjbod"/><path class="oswzfrtbd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sticky-note-x"} {...others} />);
}

export default Component;
