import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v7cgb6bbp.css';
import '../../css/s/s3uyqvb6m.css';
import '../../css/y/y15mhcd6g.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v7cgb6bbp"/><path class="s3uyqvb6m"/><path class="y15mhcd6g"/><line x1="12" x2="12" y1="7" y2="8.5"/><path class="hgmq58j-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:subscription-check"} {...others} />);
}

export default Component;
