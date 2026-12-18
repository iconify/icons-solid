import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjnqu9-vo.css';
import '../../css/o/o-gn4eb9w.css';
import '../../css/t/tk24orb7h.css';
import '../../css/y/yle-khbyh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fjnqu9-vo"/><path class="o-gn4eb9w"/><path class="tk24orb7h"/><path class="yle-khbyh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shopping-cart-2"} {...others} />);
}

export default Component;
