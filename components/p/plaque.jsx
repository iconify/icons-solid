import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sdzkw6kfy.css';
import '../../css/a/aclpudbjj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sdzkw6kfy"/><path class="aclpudbjj"/><line x1="9" x2="15" y1="17.25" y2="17.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:plaque"} {...others} />);
}

export default Component;
