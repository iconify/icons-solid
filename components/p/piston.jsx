import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s3emqz4kb.css';
import '../../css/j/japflxbfc.css';
import '../../css/w/w595rcb-u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="s3emqz4kb"/><line x1="6" x2="18" y1="6" y2="6"/><line x1="6" x2="18" y1="9" y2="9"/><path class="japflxbfc"/><circle class="w595rcb-u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:piston"} {...others} />);
}

export default Component;
