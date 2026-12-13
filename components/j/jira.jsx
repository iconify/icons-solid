import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gndi4-bnc.css';
import '../../css/i/i4otppbpm.css';
import '../../css/h/h1-5bjczp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gndi4-bnc"/><path class="i4otppbpm"/><path class="h1-5bjczp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:jira"} {...others} />);
}

export default Component;
