import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dro2rjb1l.css';
import '../../css/n/nmem9-ehy.css';
import '../../css/j/jatyvey3w.css';
import '../../css/v/vqxwl2uzq.css';
import '../../css/o/od9olabio.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dro2rjb1l wm-k"/><path class="nmem9-ehy wm-k"/><path class="jatyvey3w wm-a"/><path class="vqxwl2uzq wm-a"/><path class="od9olabio wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:cupid-bow"} {...others} />);
}

export default Component;
