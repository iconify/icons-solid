import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/v/vrpvpbb7n.css';
import '../../css/f/f-h9zcr-c.css';
import '../../css/l/l1hbp3zfv.css';
import '../../css/t/tsow6bbam.css';
import '../../css/v/vuphhy0uj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="vrpvpbb7n"/><path class="f-h9zcr-c wm-shine"/><path class="l1hbp3zfv wm-k"/><path class="tsow6bbam wm-a"/><path class="vuphhy0uj wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:folder-archive"} {...others} />);
}

export default Component;
