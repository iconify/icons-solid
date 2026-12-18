import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to-5kdesz.css';
import '../../css/p/p_4ra0bvj.css';
import '../../css/p/pqf2bh1jk.css';
import '../../css/c/cq9t-0tfa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="to-5kdesz"><path class="p_4ra0bvj"/><path class="pqf2bh1jk"/><path class="cq9t-0tfa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:search-favorite-2"} {...others} />);
}

export default Component;
