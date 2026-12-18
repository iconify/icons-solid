import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e211e9bnu.css';
import '../../css/b/bqxy_qb6z.css';
import '../../css/p/pkgn52b4h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e211e9bnu"/><path class="bqxy_qb6z"/><path class="pkgn52b4h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:import-square"} {...others} />);
}

export default Component;
