import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rvkddobwy.css';
import '../../css/i/ilptb6d0c.css';
import '../../css/v/vulvqzecs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rvkddobwy"/><path class="ilptb6d0c"/><path class="vulvqzecs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:history"} {...others} />);
}

export default Component;
