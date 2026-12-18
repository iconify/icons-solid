import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q9bkbyb2f.css';
import '../../css/h/hzs4v9b1y.css';
import '../../css/b/bmho23b5m.css';
import '../../css/f/fbf2_sbwq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q9bkbyb2f"/><path class="hzs4v9b1y"/><path class="bmho23b5m"/><path class="fbf2_sbwq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:perfume"} {...others} />);
}

export default Component;
