import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/p/pb7wkgbki.css';
import '../../css/z/zphtckb1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="pb7wkgbki"/><path class="zphtckb1h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:navigation-square"} {...others} />);
}

export default Component;
