import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j8np3-nsw.css';
import '../../css/b/byave2bcs.css';
import '../../css/m/mj3ia-aiz.css';
import '../../css/y/yvnjre16a.css';

const viewBox = {"width":60,"height":60};
const content = `<path class="j8np3-nsw"/><path class="byave2bcs"/><path class="mj3ia-aiz"/><path class="yvnjre16a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:pa11y"} {...others} />);
}

export default Component;
