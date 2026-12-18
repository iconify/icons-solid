import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gx6a8vqll.css';
import '../../css/y/y2hrmbc6a.css';
import '../../css/g/g4o02hbmf.css';
import '../../css/w/wflm7cb-d.css';
import '../../css/d/d5nhlbcuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gx6a8vqll"/><path class="y2hrmbc6a"/><path class="g4o02hbmf"/><path class="wflm7cb-d"/><path class="d5nhlbcuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:beer"} {...others} />);
}

export default Component;
