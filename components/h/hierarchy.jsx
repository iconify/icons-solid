import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/du7dq6bsu.css';
import '../../css/o/obtqoibts.css';
import '../../css/w/wrl_n_bew.css';
import '../../css/e/e0u3qtbzv.css';
import '../../css/n/nrqtibcbo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="du7dq6bsu"/><path class="obtqoibts"/><path class="wrl_n_bew"/><path class="e0u3qtbzv"/><path class="nrqtibcbo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:hierarchy"} {...others} />);
}

export default Component;
