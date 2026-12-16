import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a950dcc7p.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bta7z7b6i.css';
import '../../css/s/sr3a9wtqy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a950dcc7p secondary"/><g class="dt0cm9dhy primary"><path class="bta7z7b6i"/><path class="sr3a9wtqy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:fedora-duo"} {...others} />);
}

export default Component;
