import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q48a9zb_v.css';
import '../../css/o/oa__5fbpa.css';
import '../../css/o/oyf2v6b9f.css';

const viewBox = {"width":301,"height":28};
const content = `<path class="q48a9zb_v"/><path class="oa__5fbpa"/><path class="oyf2v6b9f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:the-wall-street-journal"} {...others} />);
}

export default Component;
