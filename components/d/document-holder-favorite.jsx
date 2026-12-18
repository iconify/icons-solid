import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to-5kdesz.css';
import '../../css/s/s-ldo-0wf.css';
import '../../css/p/pwb3vebzs.css';
import '../../css/x/xbbltbbfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="to-5kdesz"><path class="s-ldo-0wf"/><path class="pwb3vebzs"/><path class="xbbltbbfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document-holder-favorite"} {...others} />);
}

export default Component;
