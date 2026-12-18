import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n-_53s6qb.css';
import '../../css/k/knlrajb4z.css';
import '../../css/o/o-bfgcctu.css';
import '../../css/h/hzl1jkbeq.css';
import '../../css/w/whdq212lk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n-_53s6qb"/><path class="knlrajb4z"/><path class="o-bfgcctu"/><path class="hzl1jkbeq"/><path class="whdq212lk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:globe-code"} {...others} />);
}

export default Component;
