import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nvvskgbah.css';
import '../../css/d/d56_z8o7w.css';
import '../../css/b/b4o-hvahz.css';
import '../../css/a/arc26sp0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nvvskgbah"/><path class="d56_z8o7w"/><path class="b4o-hvahz"/><path class="arc26sp0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:swap-vertical"} {...others} />);
}

export default Component;
