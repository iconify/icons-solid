import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/m/mu0kftsdd.css';
import '../../css/n/nbp8albun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="mu0kftsdd"/><path class="nbp8albun"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cursor-square"} {...others} />);
}

export default Component;
