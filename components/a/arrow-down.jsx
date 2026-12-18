import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/njy3rccrx.css';
import '../../css/k/k0273seqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="njy3rccrx"/><path class="k0273seqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-down"} {...others} />);
}

export default Component;
